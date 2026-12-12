"""Generate source templates for the WorkBuddy developer platform. No credentials or external tools."""
from artwork import avatar, png, uri
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import base64, io, json

CATEGORIES='ProductDesign Engineering GameSpatial DataAI MarketingGrowth ContentCreative SalesCommerce FinanceInvestment OperationsHR ProjectQuality SecurityCompliance IndustryConsultant TencentZone WorldWise Education'.split()
FIELDS={'研发':2,'独立开发':2,'教育':15,'科研':15,'求职':9,'英语':15,'工程':10,'采购':12,'设计':1,'办公':9,'运营':5,'销售':7,'售后':7,'财务':8,'电商':7,'仓储':12,'音乐':6,'摄影':6,'写作':6,'视频':6,'外贸':14}
ALIASES={'r15':'sales-discovery','r16':'stock-lookup','r17':'acceptance-review','r18':'policy-reader'}
def pair(zh,en):
    return dict(zh=zh,en=en)
def packed(files):
    buffer=io.BytesIO()
    with ZipFile(buffer,'w') as z:
        for path,data in files.items():
            z.writestr(ZipInfo(path),data,compress_type=ZIP_DEFLATED)
    return buffer.getvalue()
def create(a,i,repo):
    key='buddy-'+ALIASES.get(a['id'],a['id'])
    title=a['name']
    prof=a.get('en',key[6:].replace('-',' ').title())
    display=pair(title,prof)
    desc='Use this role for '+prof.lower()+' tasks. Ask for missing inputs and show verifiable results.'
    summary=a['desc'].rstrip('。')
    for ending in ('。根据提供的材料逐项说明依据，列出待补信息，并给出可以核对的行动建议。','。依据用户材料梳理关键问题，列出下一步行动和核验标准。','。标明依据和待确认项，给出可复核的建议。','。指出仍待确认的细节。'):
        if 40<=len(summary+ending)<=50:
            summary+=ending
            break
    assert 40<=len(summary)<=50,(title,summary,len(summary))
    image=avatar(i)
    cat=FIELDS.get(a['sector'],12)
    prompts=[pair('请按「'+title+'」的工作方式，先告诉我你需要哪些材料。','Ask me for the information required to get started as '+prof+'.'),
             pair('请用以下样例演示你的工作流程。'+a['sample'],'Show a sample workflow with clearly marked fictional data.'),
             pair('请复核刚才的结果，给出依据和不能确定的部分。','Review the result and identify assumptions and missing evidence.')]
    config=dict(name=key,expertType='agent',version='1.0.0',description=desc,author=dict(name='isbenny',email='55179054+isbenny@users.noreply.github.com'),
        agents=['./agents/'+key+'.md'],agentName=key,homepage=repo,license='MIT',displayName=display,profession=display,
        displayDescription=pair(summary,desc),avatar='avatars/expert.png',categoryId=f'{cat:02}-'+CATEGORIES[cat-1],
        defaultInitPrompt=prompts[0],plugin=key,tags=[pair(a['sector'],CATEGORIES[cat-1]),display,pair('任务复核','Verification')],quickPrompts=prompts)
    yaml='---\n'+''.join(k+': '+json.dumps(v,ensure_ascii=False)+'\n' for k,v in dict(name=key,description=desc,displayName=display,profession=display).items())+'---\n'
    source=packed({key+'/.codebuddy-plugin/plugin.json':json.dumps(config,ensure_ascii=False,indent=2),
        key+'/agents/'+key+'.md':yaml+'\n# '+title+'\n\n'+a['prompt']+'\n',
        key+'/avatars/expert.png':png(image,512),
        key+'/README.md':'# '+title+'\n\n开发者模板，未提交审核。请先核对角色配置、署名和类别。\n\n## 测试输入\n\n'+a['sample']+'\n\n## 检查结果\n\n'+a['check']+'\n'})
    a['expert']=dict(name=key,avatar=uri(png(image)),b64=base64.b64encode(source).decode())
    return key+'.zip',source
