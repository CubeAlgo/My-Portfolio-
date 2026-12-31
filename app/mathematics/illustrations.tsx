export function DoorwayDrawing({ open }: { open: boolean }) {
  return (
    <svg className="mathematics-doorway" viewBox="0 0 360 224" aria-hidden="true">
      <g fill="none" stroke="#a8bfac" opacity=".34">
        <path d="M24 194h312M38 207h284M74 194l-16 13m226-13 16 13M104 180V94a76 76 0 0 1 152 0v86M113 180V94a67 67 0 0 1 134 0v86" />
        <path d="M36 64h63m162 0h63M36 95h53m182 0h53M36 126h53m182 0h53M36 157h63m162 0h63M64 64v31m16 0v31m-16 0v31m232-93v31m-16 0v31m16 0v31" />
        <path d="M40 43h19m-9-9v18m257 116h18m-9-9v18" />
      </g>
      <path d="M123 186V96a57 57 0 0 1 114 0v90Z" fill="#192722" stroke="#c1d2b6" strokeWidth="2" />
      <path d="M132 177V96a48 48 0 0 1 96 0v81Z" fill="#b9bb85" />
      <g className={open ? 'mathematics-door mathematics-door--open' : 'mathematics-door'}>
        <path d="M132 177V96a48 48 0 0 1 96 0v81Z" fill="#667a61" stroke="#d4d7ae" strokeWidth="2" />
        <path d="M143 103v-7a37 37 0 0 1 74 0v7Zm0 10h74v53h-74Z" fill="#4a6152" stroke="#a9bb9e" />
        <path d="M180 64v30m-20-19 20 19 20-19m-42 51h44v26h-44Z" fill="none" stroke="#a9bb9e" opacity=".65" />
        <circle cx="211" cy="137" r="3.5" fill="#f3d09a" />
      </g>
      <path d="M115 179h130v8H115zm-9 8h148v7H106z" fill="#3c5447" stroke="#a8bfac" />
    </svg>
  );
}

export function VaultDrawing() {
  return (
    <svg className="mathematics-vault-drawing" viewBox="0 0 360 224" aria-hidden="true">
      <g fill="none" stroke="#a6b8eb" opacity=".38">
        <path d="M34 185h292M46 196h268M57 92h34m-17-17v34m205 28h28m-14-14v28M107 67V37h141v30m-154 0h167" />
        <circle cx="177" cy="52" r="8" />
        <path d="m177 44 8 8-8 8-8-8Z" />
      </g>
      <path d="m105 81 20-19h129l20 19v102H105Z" fill="#374775" stroke="#c0cef8" strokeWidth="2" />
      <path d="M105 81h169v102H105Zm9 9h151v84H114Z" fill="#273860" stroke="#aebff0" />
      <g className="mathematics-vault-drawer" stroke="#b7c8fa">
        <path d="M124 99h131v29H124z" fill="#566aa2" />
        <path d="M137 103h105v21H137z" fill="none" opacity=".5" />
        <path d="M180 110h19v7h-19z" fill="#c6d1ed" />
      </g>
      <g stroke="#b7c8fa">
        <path d="M124 136h131v29H124z" fill="#42588e" />
        <path d="M137 140h105v21H137z" fill="none" opacity=".5" />
        <path d="M180 147h19v7h-19z" fill="#c6d1ed" />
      </g>
      <path d="m105 81-13 12v90h13m169 0 10-10V73l-30-11" fill="none" stroke="#aebff0" />
    </svg>
  );
}

export function ClassroomDrawing() {
  return (
    <svg className="mathematics-classroom-drawing" viewBox="0 0 680 314" role="img" aria-label="Classroom with wooden desks and a chalkboard showing the six pairs AB, AC, AD, BC, BD, and CD">
      <path d="M0 0h680v314H0z" fill="#334d41" />
      <path d="M0 219h680v95H0z" fill="#705844" />
      <path d="M0 218h680m-680 9h680M90 314l126-95m-15 95 81-95m27 95 33-95m75 95-9-95m120 95-54-95m166 95-99-95M0 266h680" fill="none" stroke="#bc9e75" opacity=".42" />
      <path d="M0 29h105v143H0m0-130h91v117H0" fill="#88a59a" stroke="#d0bc93" strokeWidth="3" />
      <path d="M0 99h91M46 42v117" stroke="#d0bc93" strokeWidth="4" />
      <path d="M129 29h448v163H129z" fill="#ac8960" stroke="#e0c296" strokeWidth="2" />
      <path d="M140 40h426v140H140z" fill="#203a31" stroke="#172c25" strokeWidth="2" />
      <path d="M124 188h458v9H124z" fill="#c09c71" />
      <path d="M469 184h34m16 0h16" stroke="#eee5cc" strokeWidth="3" strokeLinecap="round" />
      <g fill="#f6edd6" fontFamily="Georgia, serif">
        <text x="164" y="77" fontSize="27">Four students, six pairs</text>
        <text x="164" y="119" fontSize="21">A: AB, AC, AD</text>
        <text x="164" y="147" fontSize="21">B: BC, BD</text>
        <text x="164" y="171" fontSize="21">C: CD</text>
        <text x="447" y="149" fontSize="30">3 + 2 + 1</text>
      </g>
      <path d="M163 87h298m-17 69h103" fill="none" stroke="#a9c5a5" strokeWidth="2" strokeLinecap="round" />
      <g fill="#ac8960" stroke="#402e27" strokeWidth="3" strokeLinejoin="round">
        <path d="M28 306v-37m114 34v-34m-85 25v-44m109 41v-41M53 240h121l-26 31H18z" />
        <path d="M248 314v-34m129 34v-34m-96 15v-32m113 32v-32m-118-11h129l-23 32H237z" />
        <path d="M490 299v-40m123 40v-40m-106 22v-40m123 40v-40m-128-7h128l-9 31H482z" />
      </g>
      <g fill="#eee5cc" stroke="#534637" strokeWidth="2">
        <path d="m71 246 49 1-13 16-53-1Zm216 12 51 1-11 17-57-1Zm245-17 48 1-4 16-53-1Z" />
      </g>
    </svg>
  );
}
