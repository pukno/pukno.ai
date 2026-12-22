/* Bootstrap Icons | https://github.com/twbs/icons/blob/main/LICENSE
MIT License
Copyright (c) 2019-2024 The Bootstrap Authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
{
const icons = {
    "layout-split": "<path d=\"M0 3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm8.5-1v12H14a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1zm-1 0H2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h5.5z\"/>",
    "speedometer2": "<path d=\"M8 4a.5.5 0 0 1 .5.5V6a.5.5 0 0 1-1 0V4.5A.5.5 0 0 1 8 4M3.732 5.732a.5.5 0 0 1 .707 0l.915.914a.5.5 0 1 1-.708.708l-.914-.915a.5.5 0 0 1 0-.707M2 10a.5.5 0 0 1 .5-.5h1.586a.5.5 0 0 1 0 1H2.5A.5.5 0 0 1 2 10m9.5 0a.5.5 0 0 1 .5-.5h1.5a.5.5 0 0 1 0 1H12a.5.5 0 0 1-.5-.5m.754-4.246a.39.39 0 0 0-.527-.02L7.547 9.31a.91.91 0 1 0 1.302 1.258l3.434-4.297a.39.39 0 0 0-.029-.518z\"/>\n  <path fill-rule=\"evenodd\" d=\"M0 10a8 8 0 1 1 15.547 2.661c-.442 1.253-1.845 1.602-2.932 1.25C11.309 13.488 9.475 13 8 13c-1.474 0-3.31.488-4.615.911-1.087.352-2.49.003-2.932-1.25A8 8 0 0 1 0 10m8-7a7 7 0 0 0-6.603 9.329c.203.575.923.876 1.68.63C4.397 12.533 6.358 12 8 12s3.604.532 4.923.96c.757.245 1.477-.056 1.68-.631A7 7 0 0 0 8 3\"/>",
    "layers": "<path d=\"M8.235 1.559a.5.5 0 0 0-.47 0l-7.5 4a.5.5 0 0 0 0 .882L3.188 8 .264 9.559a.5.5 0 0 0 0 .882l7.5 4a.5.5 0 0 0 .47 0l7.5-4a.5.5 0 0 0 0-.882L12.813 8l2.922-1.559a.5.5 0 0 0 0-.882zm3.515 7.008L14.438 10 8 13.433 1.562 10 4.25 8.567l3.515 1.874a.5.5 0 0 0 .47 0zM8 9.433 1.562 6 8 2.567 14.438 6z\"/>",
    "clock-history": "<path d=\"M8.515 1.019A7 7 0 0 0 8 1V0a8 8 0 0 1 .589.022zm2.004.45a7 7 0 0 0-.985-.299l.219-.976q.576.129 1.126.342zm1.37.71a7 7 0 0 0-.439-.27l.493-.87a8 8 0 0 1 .979.654l-.615.789a7 7 0 0 0-.418-.302zm1.834 1.79a7 7 0 0 0-.653-.796l.724-.69q.406.429.747.91zm.744 1.352a7 7 0 0 0-.214-.468l.893-.45a8 8 0 0 1 .45 1.088l-.95.313a7 7 0 0 0-.179-.483m.53 2.507a7 7 0 0 0-.1-1.025l.985-.17q.1.58.116 1.17zm-.131 1.538q.05-.254.081-.51l.993.123a8 8 0 0 1-.23 1.155l-.964-.267q.069-.247.12-.501m-.952 2.379q.276-.436.486-.908l.914.405q-.24.54-.555 1.038zm-.964 1.205q.183-.183.35-.378l.758.653a8 8 0 0 1-.401.432z\"/>\n  <path d=\"M8 1a7 7 0 1 0 4.95 11.95l.707.707A8.001 8.001 0 1 1 8 0z\"/>\n  <path d=\"M7.5 3a.5.5 0 0 1 .5.5v5.21l3.248 1.856a.5.5 0 0 1-.496.868l-3.5-2A.5.5 0 0 1 7 9V3.5a.5.5 0 0 1 .5-.5\"/>",
    "house": "<path d=\"M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM13 7.207V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7.207l5-5z\"/>",
    "people": "<path d=\"M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1zm-7.978-1L7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002-.014.002zM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4m3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6.936 9.28a6 6 0 0 0-1.23-.247A7 7 0 0 0 5 9c-4 0-5 3-5 4q0 1 1 1h4.216A2.24 2.24 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816M4.92 10A5.5 5.5 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275ZM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0m3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4\"/>",
    "heart-pulse": "<path d=\"m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053.918 3.995.78 5.323 1.508 7H.43c-2.128-5.697 4.165-8.83 7.394-5.857q.09.083.176.171a3 3 0 0 1 .176-.17c3.23-2.974 9.522.159 7.394 5.856h-1.078c.728-1.677.59-3.005.108-3.947C13.486.878 10.4.28 8.717 2.01zM2.212 10h1.315C4.593 11.183 6.05 12.458 8 13.795c1.949-1.337 3.407-2.612 4.473-3.795h1.315c-1.265 1.566-3.14 3.25-5.788 5-2.648-1.75-4.523-3.434-5.788-5\"/>\n  <path d=\"M10.464 3.314a.5.5 0 0 0-.945.049L7.921 8.956 6.464 5.314a.5.5 0 0 0-.88-.091L3.732 8H.5a.5.5 0 0 0 0 1H4a.5.5 0 0 0 .416-.223l1.473-2.209 1.647 4.118a.5.5 0 0 0 .945-.049l1.598-5.593 1.457 3.642A.5.5 0 0 0 12 9h3.5a.5.5 0 0 0 0-1h-3.162z\"/>",
    "credit-card": "<path d=\"M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v1h14V4a1 1 0 0 0-1-1zm13 4H1v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1z\"/>\n  <path d=\"M2 10a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z\"/>",
    "hourglass-split": "<path d=\"M2.5 15a.5.5 0 1 1 0-1h1v-1a4.5 4.5 0 0 1 2.557-4.06c.29-.139.443-.377.443-.59v-.7c0-.213-.154-.451-.443-.59A4.5 4.5 0 0 1 3.5 3V2h-1a.5.5 0 0 1 0-1h11a.5.5 0 0 1 0 1h-1v1a4.5 4.5 0 0 1-2.557 4.06c-.29.139-.443.377-.443.59v.7c0 .213.154.451.443.59A4.5 4.5 0 0 1 12.5 13v1h1a.5.5 0 0 1 0 1zm2-13v1c0 .537.12 1.045.337 1.5h6.326c.216-.455.337-.963.337-1.5V2zm3 6.35c0 .701-.478 1.236-1.011 1.492A3.5 3.5 0 0 0 4.5 13s.866-1.299 3-1.48zm1 0v3.17c2.134.181 3 1.48 3 1.48a3.5 3.5 0 0 0-1.989-3.158C8.978 9.586 8.5 9.052 8.5 8.351z\"/>",
    "check2-square": "<path d=\"M3 14.5A1.5 1.5 0 0 1 1.5 13V3A1.5 1.5 0 0 1 3 1.5h8a.5.5 0 0 1 0 1H3a.5.5 0 0 0-.5.5v10a.5.5 0 0 0 .5.5h10a.5.5 0 0 0 .5-.5V8a.5.5 0 0 1 1 0v5a1.5 1.5 0 0 1-1.5 1.5z\"/>\n  <path d=\"m8.354 10.354 7-7a.5.5 0 0 0-.708-.708L8 9.293 5.354 6.646a.5.5 0 1 0-.708.708l3 3a.5.5 0 0 0 .708 0\"/>",
    "grid-3x3-gap": "<path d=\"M4 2v2H2V2zm1 12v-2a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1m0-5V7a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1m0-5V2a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1m5 10v-2a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1m0-5V7a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1m0-5V2a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1M9 2v2H7V2zm5 0v2h-2V2zM4 7v2H2V7zm5 0v2H7V7zm5 0h-2v2h2zM4 12v2H2v-2zm5 0v2H7v-2zm5 0v2h-2v-2zM12 1a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zm-1 6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1zm1 4a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1z\"/>",
    "folder-plus": "<path d=\"m.5 3 .04.87a2 2 0 0 0-.342 1.311l.637 7A2 2 0 0 0 2.826 14H9v-1H2.826a1 1 0 0 1-.995-.91l-.637-7A1 1 0 0 1 2.19 4h11.62a1 1 0 0 1 .996 1.09L14.54 8h1.005l.256-2.819A2 2 0 0 0 13.81 3H9.828a2 2 0 0 1-1.414-.586l-.828-.828A2 2 0 0 0 6.172 1H2.5a2 2 0 0 0-2 2m5.672-1a1 1 0 0 1 .707.293L7.586 3H2.19q-.362.002-.683.12L1.5 2.98a1 1 0 0 1 1-.98z\"/>\n  <path d=\"M13.5 9a.5.5 0 0 1 .5.5V11h1.5a.5.5 0 1 1 0 1H14v1.5a.5.5 0 1 1-1 0V12h-1.5a.5.5 0 0 1 0-1H13V9.5a.5.5 0 0 1 .5-.5\"/>",
    "lightbulb": "<path d=\"M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13a.5.5 0 0 1 0 1 .5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1 0-1 .5.5 0 0 1 0-1 .5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m6-5a5 5 0 0 0-3.479 8.592c.263.254.514.564.676.941L5.83 12h4.342l.632-1.467c.162-.377.413-.687.676-.941A5 5 0 0 0 8 1\"/>",
    "person-circle": "<path d=\"M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0\"/>\n  <path fill-rule=\"evenodd\" d=\"M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1\"/>",
    "book": "<path d=\"M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783\"/>",
    "chat": "<path d=\"M2.678 11.894a1 1 0 0 1 .287.801 11 11 0 0 1-.398 2c1.395-.323 2.247-.697 2.634-.893a1 1 0 0 1 .71-.074A8 8 0 0 0 8 14c3.996 0 7-2.807 7-6s-3.004-6-7-6-7 2.808-7 6c0 1.468.617 2.83 1.678 3.894m-.493 3.905a22 22 0 0 1-.713.129c-.2.032-.352-.176-.273-.362a10 10 0 0 0 .244-.637l.003-.01c.248-.72.45-1.548.524-2.319C.743 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7-3.582 7-8 7a9 9 0 0 1-2.347-.306c-.52.263-1.639.742-3.468 1.105\"/>",
    "folder": "<path d=\"M.54 3.87.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.826a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31zM2.19 4a1 1 0 0 0-.996 1.09l.637 7a1 1 0 0 0 .995.91h10.348a1 1 0 0 0 .995-.91l.637-7A1 1 0 0 0 13.81 4zm4.69-1.707A1 1 0 0 0 6.172 2H2.5a1 1 0 0 0-1 .981l.006.139q.323-.119.684-.12h5.396z\"/>",
    "stars": "<path d=\"M7.657 6.247c.11-.33.576-.33.686 0l.645 1.937a2.89 2.89 0 0 0 1.829 1.828l1.936.645c.33.11.33.576 0 .686l-1.937.645a2.89 2.89 0 0 0-1.828 1.829l-.645 1.936a.361.361 0 0 1-.686 0l-.645-1.937a2.89 2.89 0 0 0-1.828-1.828l-1.937-.645a.361.361 0 0 1 0-.686l1.937-.645a2.89 2.89 0 0 0 1.828-1.828zM3.794 1.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387A1.73 1.73 0 0 0 4.593 5.69l-.387 1.162a.217.217 0 0 1-.412 0L3.407 5.69A1.73 1.73 0 0 0 2.31 4.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387A1.73 1.73 0 0 0 3.407 2.31zM10.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.16 1.16 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.16 1.16 0 0 0-.732-.732L9.1 2.137a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732z\"/>",
    "activity": "<path fill-rule=\"evenodd\" d=\"M6 2a.5.5 0 0 1 .47.33L10 12.036l1.53-4.208A.5.5 0 0 1 12 7.5h3.5a.5.5 0 0 1 0 1h-3.15l-1.88 5.17a.5.5 0 0 1-.94 0L6 3.964 4.47 8.171A.5.5 0 0 1 4 8.5H.5a.5.5 0 0 1 0-1h3.15l1.88-5.17A.5.5 0 0 1 6 2\"/>",
    "clock": "<path d=\"M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z\"/>\n  <path d=\"M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0\"/>",
    "search": "<path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\"/>",
    "magic": "<path d=\"M9.5 2.672a.5.5 0 1 0 1 0V.843a.5.5 0 0 0-1 0zm4.5.035A.5.5 0 0 0 13.293 2L12 3.293a.5.5 0 1 0 .707.707zM7.293 4A.5.5 0 1 0 8 3.293L6.707 2A.5.5 0 0 0 6 2.707zm-.621 2.5a.5.5 0 1 0 0-1H4.843a.5.5 0 1 0 0 1zm8.485 0a.5.5 0 1 0 0-1h-1.829a.5.5 0 0 0 0 1zM13.293 10A.5.5 0 1 0 14 9.293L12.707 8a.5.5 0 1 0-.707.707zM9.5 11.157a.5.5 0 0 0 1 0V9.328a.5.5 0 0 0-1 0zm1.854-5.097a.5.5 0 0 0 0-.706l-.708-.708a.5.5 0 0 0-.707 0L8.646 5.94a.5.5 0 0 0 0 .707l.708.708a.5.5 0 0 0 .707 0l1.293-1.293Zm-3 3a.5.5 0 0 0 0-.706l-.708-.708a.5.5 0 0 0-.707 0L.646 13.94a.5.5 0 0 0 0 .707l.708.708a.5.5 0 0 0 .707 0z\"/>",
    "gear": "<path d=\"M8 4.754a3.246 3.246 0 1 0 0 6.492 3.246 3.246 0 0 0 0-6.492M5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0\"/>\n  <path d=\"M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52zm-2.633.283c.246-.835 1.428-.835 1.674 0l.094.319a1.873 1.873 0 0 0 2.693 1.115l.291-.16c.764-.415 1.6.42 1.184 1.185l-.159.292a1.873 1.873 0 0 0 1.116 2.692l.318.094c.835.246.835 1.428 0 1.674l-.319.094a1.873 1.873 0 0 0-1.115 2.693l.16.291c.415.764-.42 1.6-1.185 1.184l-.291-.159a1.873 1.873 0 0 0-2.693 1.116l-.094.318c-.246.835-1.428.835-1.674 0l-.094-.319a1.873 1.873 0 0 0-2.692-1.115l-.292.16c-.764.415-1.6-.42-1.184-1.185l.159-.291A1.873 1.873 0 0 0 1.945 8.93l-.319-.094c-.835-.246-.835-1.428 0-1.674l.319-.094A1.873 1.873 0 0 0 3.06 4.377l-.16-.292c-.415-.764.42-1.6 1.185-1.184l.292.159a1.873 1.873 0 0 0 2.692-1.115z\"/>",
    "info-circle": "<path d=\"M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16\"/>\n  <path d=\"m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0\"/>",
    "list-columns-reverse": "<path fill-rule=\"evenodd\" d=\"M0 .5A.5.5 0 0 1 .5 0h2a.5.5 0 0 1 0 1h-2A.5.5 0 0 1 0 .5m4 0a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1h-10A.5.5 0 0 1 4 .5m-4 2A.5.5 0 0 1 .5 2h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5m4 0a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m-4 2A.5.5 0 0 1 .5 4h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5m4 0a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m-4 2A.5.5 0 0 1 .5 6h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5m4 0a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 0 1h-8a.5.5 0 0 1-.5-.5m-4 2A.5.5 0 0 1 .5 8h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5m4 0a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 0 1h-8a.5.5 0 0 1-.5-.5m-4 2a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5m4 0a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1h-10a.5.5 0 0 1-.5-.5m-4 2a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5m4 0a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5m-4 2a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5m4 0a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5\"/>",
    "lock": "<path fill-rule=\"evenodd\" d=\"M8 0a4 4 0 0 1 4 4v2.05a2.5 2.5 0 0 1 2 2.45v5a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 2 13.5v-5a2.5 2.5 0 0 1 2-2.45V4a4 4 0 0 1 4-4M4.5 7A1.5 1.5 0 0 0 3 8.5v5A1.5 1.5 0 0 0 4.5 15h7a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 11.5 7zM8 1a3 3 0 0 0-3 3v2h6V4a3 3 0 0 0-3-3\"/>",
    "layout-sidebar-inset": "<path d=\"M14 2a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM2 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2z\"/>\n  <path d=\"M3 4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z\"/>",
    "cpu": "<path d=\"M5 0a.5.5 0 0 1 .5.5V2h1V.5a.5.5 0 0 1 1 0V2h1V.5a.5.5 0 0 1 1 0V2h1V.5a.5.5 0 0 1 1 0V2A2.5 2.5 0 0 1 14 4.5h1.5a.5.5 0 0 1 0 1H14v1h1.5a.5.5 0 0 1 0 1H14v1h1.5a.5.5 0 0 1 0 1H14v1h1.5a.5.5 0 0 1 0 1H14a2.5 2.5 0 0 1-2.5 2.5v1.5a.5.5 0 0 1-1 0V14h-1v1.5a.5.5 0 0 1-1 0V14h-1v1.5a.5.5 0 0 1-1 0V14h-1v1.5a.5.5 0 0 1-1 0V14A2.5 2.5 0 0 1 2 11.5H.5a.5.5 0 0 1 0-1H2v-1H.5a.5.5 0 0 1 0-1H2v-1H.5a.5.5 0 0 1 0-1H2v-1H.5a.5.5 0 0 1 0-1H2A2.5 2.5 0 0 1 4.5 2V.5A.5.5 0 0 1 5 0m-.5 3A1.5 1.5 0 0 0 3 4.5v7A1.5 1.5 0 0 0 4.5 13h7a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 11.5 3zM5 6.5A1.5 1.5 0 0 1 6.5 5h3A1.5 1.5 0 0 1 11 6.5v3A1.5 1.5 0 0 1 9.5 11h-3A1.5 1.5 0 0 1 5 9.5zM6.5 6a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5z\"/>",
    "chevron-down": "<path fill-rule=\"evenodd\" d=\"M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708\"/>",
    "pencil-square": "<path d=\"M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z\"/>\n  <path fill-rule=\"evenodd\" d=\"M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z\"/>",
    "paperclip": "<path d=\"M4.5 3a2.5 2.5 0 0 1 5 0v9a1.5 1.5 0 0 1-3 0V5a.5.5 0 0 1 1 0v7a.5.5 0 0 0 1 0V3a1.5 1.5 0 1 0-3 0v9a2.5 2.5 0 0 0 5 0V5a.5.5 0 0 1 1 0v7a3.5 3.5 0 1 1-7 0z\"/>",
    "sliders": "<path fill-rule=\"evenodd\" d=\"M11.5 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M9.05 3a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0V3zM4.5 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M2.05 8a2.5 2.5 0 0 1 4.9 0H16v1H6.95a2.5 2.5 0 0 1-4.9 0H0V8zm9.45 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m-2.45 1a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0v-1z\"/>",
    "binoculars-fill": "<path d=\"M4.5 1A1.5 1.5 0 0 0 3 2.5V3h4v-.5A1.5 1.5 0 0 0 5.5 1zM7 4v1h2V4h4v.882a.5.5 0 0 0 .276.447l.895.447A1.5 1.5 0 0 1 15 7.118V13H9v-1.5a.5.5 0 0 1 .146-.354l.854-.853V9.5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5v.793l.854.853A.5.5 0 0 1 7 11.5V13H1V7.118a1.5 1.5 0 0 1 .83-1.342l.894-.447A.5.5 0 0 0 3 4.882V4zM1 14v.5A1.5 1.5 0 0 0 2.5 16h3A1.5 1.5 0 0 0 7 14.5V14zm8 0v.5a1.5 1.5 0 0 0 1.5 1.5h3a1.5 1.5 0 0 0 1.5-1.5V14zm4-11H9v-.5A1.5 1.5 0 0 1 10.5 1h1A1.5 1.5 0 0 1 13 2.5z\"/>",
    "lightbulb-fill": "<path d=\"M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13h-5a.5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m3 8.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1-.5-.5\"/>",
    "mic": "<path d=\"M3.5 6.5A.5.5 0 0 1 4 7v1a4 4 0 0 0 8 0V7a.5.5 0 0 1 1 0v1a5 5 0 0 1-4.5 4.975V15h3a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1h3v-2.025A5 5 0 0 1 3 8V7a.5.5 0 0 1 .5-.5\"/>\n  <path d=\"M10 8a2 2 0 1 1-4 0V3a2 2 0 1 1 4 0zM8 0a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V3a3 3 0 0 0-3-3\"/>",
    "arrow-up": "<path fill-rule=\"evenodd\" d=\"M8 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L7.5 2.707V14.5a.5.5 0 0 0 .5.5\"/>",
    "moon": "<path d=\"M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278M4.858 1.311A7.27 7.27 0 0 0 1.025 7.71c0 4.02 3.279 7.276 7.319 7.276a7.32 7.32 0 0 0 5.205-2.162q-.506.063-1.029.063c-4.61 0-8.343-3.714-8.343-8.29 0-1.167.242-2.278.681-3.286\"/>",
    "sun": "<path d=\"M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6m0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708\"/>",
    "list": "<path fill-rule=\"evenodd\" d=\"M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5\"/>",
    "view-stacked": "<path d=\"M3 0h10a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2m0 1a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zm0 8h10a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2m0 1a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1z\"/>"
};
(() => {
    const root = document.querySelector('.product-demo');
    const el = document.documentElement.lang === 'el';
    const t = (en, gr) => el ? gr : en;
    // Inline paths also work when the landing page is opened via file://.
    const icon = name => `<svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">${icons[name]}</svg>`;
    const mark = '<img class="pd-mark" src="assets/product-mark.svg" alt="">';
    const control = (id, name, label) => `<button type="button" data-action="${id}" title="${label}" aria-label="${label}">${icon(name)}</button>`;
    const newChat = t('New chat', 'Νέα συνομιλία');
    // Order and labels follow screens/chat/starters.rs. Replies are local examples, not model output.
    const starters = [
        ['folder-plus', t('Start a project', 'Ξεκίνα ένα έργο'), t('What’s your project called, and what would you like to achieve?', 'Πώς λέγεται το έργο σου και τι θέλεις να πετύχεις;')],
        ['lightbulb', t('Research and keep it', 'Έρευνα και αποθήκευση'), t('What topic would you like me to research?', 'Ποιο θέμα θέλεις να ερευνήσω;')],
        ['person-circle', t('What do you know about me?', 'Τι γνωρίζεις για μένα;'), t('You prefer quiet mornings for design work and short notes after meetings.', 'Προτιμάς να σχεδιάζεις τα ήσυχα πρωινά και να κρατάς σύντομες σημειώσεις μετά τις συναντήσεις.')],
        ['layout-split', 'WeekAgenda + LifeDashboard', t('Monday · Review the designs. Wednesday · Meet the team. Friday · Send the final draft.', 'Δευτέρα · Έλεγχος σχεδίων. Τετάρτη · Συνάντηση ομάδας. Παρασκευή · Αποστολή τελικού σχεδίου.')],
        ['speedometer2', 'LifeDashboard', t('This week: two project deadlines, one appointment and a weekend walk.', 'Αυτή την εβδομάδα: δύο προθεσμίες, ένα ραντεβού και μια βόλτα το Σαββατοκύριακο.')],
        ['layers', t('3-day recap', 'Ανασκόπηση τριημέρου'), t('Monday: first sketches. Tuesday: team feedback. Wednesday: revised prototype.', 'Δευτέρα: πρώτα σκίτσα. Τρίτη: σχόλια ομάδας. Τετάρτη: ανανεωμένο πρωτότυπο.')],
        ['clock-history', t('Yesterday in detail', 'Η χθεσινή μέρα αναλυτικά'), t('09:00 · Design review. 11:30 · Prototype updates. 15:00 · Client call.', '09:00 · Έλεγχος σχεδίων. 11:30 · Αλλαγές στο πρωτότυπο. 15:00 · Κλήση με πελάτη.')],
        ['house', t('Home overview', 'Σπίτι'), t('The kitchen shelves are due on Thursday. You still need to choose the lighting.', 'Τα ράφια της κουζίνας έρχονται την Πέμπτη. Μένει να διαλέξεις φωτισμό.')],
        ['people', t('Friends & family', 'Φίλοι και οικογένεια'), t('Lunch with Alex on Saturday, then a family walk on Sunday.', 'Γεύμα με τον Άλεξ το Σάββατο και οικογενειακή βόλτα την Κυριακή.')],
        ['heart-pulse', t('Health & wellness', 'Υγεία και ευεξία'), t('You planned two lunchtime walks and a Saturday bike ride.', 'Προγραμμάτισες δύο μεσημεριανές βόλτες και ποδηλασία το Σάββατο.')],
        ['credit-card', t('Upcoming bills', 'Επόμενοι λογαριασμοί'), t('Internet · €32 on Friday. Electricity · €68 next Tuesday.', 'Ίντερνετ · 32 € την Παρασκευή. Ρεύμα · 68 € την επόμενη Τρίτη.')],
        ['hourglass-split', t('Where did my time go?', 'Πού πήγε ο χρόνος μου;'), t('Design took up half of your 30 working hours this week.', 'Ο σχεδιασμός κάλυψε τις μισές από τις 30 ώρες εργασίας σου αυτή την εβδομάδα.')],
        ['check2-square', t('What did I leave unfinished?', 'Τι άφησα στη μέση;'), t('You drafted the proposal but haven’t added the budget or sent it for review.', 'Έγραψες την πρόταση αλλά δεν πρόσθεσες τον προϋπολογισμό ούτε την έστειλες για έλεγχο.')],
        ['grid-3x3-gap', t('When am I most focused?', 'Πότε συγκεντρώνομαι καλύτερα;'), t('Your longest uninterrupted sessions were on Tuesdays between 09:00 and 11:00.', 'Είχες τα μεγαλύτερα διαστήματα χωρίς διακοπές τις Τρίτες μεταξύ 09:00 και 11:00.')]
    ];
    const descriptions = [t("Tell PUKNO what you're working on. It tracks the tasks and decisions.", 'Πες στο PUKNO με τι ασχολείσαι. Παρακολουθεί τις εργασίες και τις αποφάσεις σου.'), t("Look into a topic and keep what's found, to come back to later.", 'Ερεύνησε ένα θέμα και κράτησε τα ευρήματα για αργότερα.')];
    const starter = i => `<button type="button" data-starter="${i}">${icon(starters[i][0])}<span>${starters[i][1]}</span>${i < 2 ? `<small>${descriptions[i]}</small>` : ''}</button>`;
    const menu = [['folder', 'Artifacts'], ['stars', 'Skills'], ['activity', t('Activity', 'Δραστηριότητα')], ['clock', t('Timeline', 'Χρονολόγιο')], ['search', t('Search', 'Αναζήτηση')], ['magic', t('Customise PUKNO', 'Προσαρμογή PUKNO')]];
    const browse = t('Browse examples', 'Δες παραδείγματα');
    const ask = t('Ask a question…', 'Κάνε μια ερώτηση…');
    const samples = [
        [11, t('Time chart', 'Χρόνος')], [13, t('Focus heatmap', 'Χάρτης συγκέντρωσης')],
        [14, 'Mermaid'], [15, 'SVG']
    ];
    const shortcuts = samples.map(([id,label]) => `<button type="button" data-starter="${id}">${label}</button>`).join('');
    const project = 'pukno-model-explorer';
    const files = {
        'app/main.py': 'from pathlib import Path\n\nDATA = Path("data/models.json")',
        'app/views.py': 'def model_title(model):\n    return model["name"]',
        'data/models.json': '[{"name": "Gemma 4 E2B", "quantization": "afq4"}]',
        'seed/README.md': '# Seed data\nSample model descriptions for the explorer.',
        'tests/test_models.py': 'def test_model_title():\n    assert model_title({"name": "Gemma"}) == "Gemma"',
        '.dockerignore': '.env\n.git\n__pycache__',
        '.env': null,
        '.env.example': null,
        '.gitignore': '.env\n.venv/\n__pycache__/',
        'compose.yml': 'services:\n  explorer:\n    build: .',
        'Dockerfile': 'FROM python:3.12-slim\nWORKDIR /app\nCOPY . .',
        'pyproject.toml': '[project]\nname = "pukno-model-explorer"\nversion = "0.1.0"',
        'README.md': '# PUKNO Model Explorer\n\n'+t('Compare local models by size and capabilities. The catalogue lives in data/models.json.', 'Σύγκρινε τοπικά μοντέλα με βάση το μέγεθος και τις δυνατότητές τους. Ο κατάλογος βρίσκεται στο data/models.json.'),
        'requirements.txt': 'pytest\nstreamlit'
    };
    const chats = [11,13,12];
    const filterLabel = t('Filter files…','Φίλτρο αρχείων…');
    const searchLabel = t('Search chats…','Αναζήτηση συνομιλιών…');
    const panelLabel = t('Projects and chats','Έργα και συνομιλίες');
    const historyPanel = `
        <div class="pd-history" hidden>
            <div class="pd-scroll">
                <label>${t('PROJECTS','ΕΡΓΑ')}<input type="search" placeholder="${filterLabel}"></label>
                <details open class="pd-project"><summary title="${project}"><span>${project}</span></summary>
                    <div class="pd-files"></div>
                    <small>${t('Click to view · double-click to keep open · ⌘-click to mention','Κλικ για προβολή · διπλό κλικ για διατήρηση · ⌘-κλικ για αναφορά')}</small>
                </details>
                <div class="pd-search"><label>${t('CHATS','ΣΥΝΟΜΙΛΙΕΣ')}<input type="search" placeholder="${searchLabel}"></label>${control('home','pencil-square',newChat)}</div>
                <details open class="pd-yesterday"><summary>${t('Yesterday','Χθες')} <b></b></summary><div class="pd-chats"></div></details>
                <small class="pd-empty" hidden>${t('No chats match your search.','Δεν βρέθηκαν συνομιλίες.')}</small>
            </div>
            <div class="pd-count"></div>
        </div>`;
    root.innerHTML = `
        <div class="pd-caption"><span>${t('Interactive preview · Pick a starter to see a sample reply. No questions are sent.', 'Διαδραστική προεπισκόπηση · Διάλεξε μια ερώτηση για να δεις ένα δείγμα απάντησης. Δεν αποστέλλονται ερωτήσεις.')}</span>
        <button type="button" data-action="theme" aria-pressed="false">${icon('moon')}${t('Dark mode', 'Σκούρα εμφάνιση')}</button></div>
        <div class="pd-samples">${t('Try a reply:', 'Δοκίμασε μια απάντηση:')}${shortcuts}</div>
        <div class="pd-window">
            <div class="pd-chrome"><i></i><i></i><i></i>${control('sidebar', 'layout-sidebar-inset', t('Toggle sidebar', 'Πλευρική στήλη'))}<span></span>${icon('list')}${icon('view-stacked')}</div>
            <div class="pd-body">
                <div class="pd-side">
                    <div class="pd-brand">${mark}<span>pukno</span></div>
                    <button type="button" data-action="home" title="${t('Ask PUKNO', 'Ρώτησε το PUKNO')}">${icon('chat')}<span>${t('Ask PUKNO', 'Ρώτησε το PUKNO')}</span></button>
                    ${menu.map(([key,label]) => `<div title="${label}">${icon(key)}<span>${label}</span></div>`).join('')}
                    <div class="pd-bottom">${['gear','info-circle','list-columns-reverse','lock'].map(icon).join('')}</div>
                </div>
                <div class="pd-main">
                    <div class="pd-tools">${control('history','layout-sidebar-inset',panelLabel)}<span class="pd-model">${icon('cpu')}Gemma 4 E2B Instruct · afq4 <i></i>${icon('chevron-down')}</span>
                        <span class="pd-status">●　<b>${t('Not loaded', 'Δεν φορτώθηκε')}</b> · ${t('Loads with first message', 'Φορτώνεται με το πρώτο μήνυμα')}</span>
                        ${icon('folder-plus')}${control('home','pencil-square',newChat)}</div>
                    <div class="pd-workspace">
                    ${historyPanel}
                    <div class="pd-content">
                    <div class="pd-tabs" hidden></div>
                    <div class="pd-file" hidden><pre></pre></div>
                    <div class="pd-stage">
                        <div class="pd-start">
                            ${mark}<div class="pd-title">${t('Start from your memory', 'Ξεκίνα από τη μνήμη σου')}</div>
                            <div class="pd-hint">${t("PUKNO remembers what you do and keeps track of what you're working on.", 'Το PUKNO θυμάται τι κάνεις και παρακολουθεί όσα δουλεύεις.')}</div>
                            <div class="pd-columns">
                                <div class="pd-card"><strong>${t('YOUR WORK','Η ΔΟΥΛΕΙΑ ΣΟΥ')}</strong>
                                    ${t('PUKNO can keep track of your projects — tasks, decisions and what you learn.', 'Το PUKNO παρακολουθεί τα έργα σου — εργασίες, αποφάσεις και όσα μαθαίνεις.')}
                                    <div class="pd-projects">${starter(0)}${starter(1)}</div>${starter(2)}
                                    <small>${icon('info-circle')}${t('Kept as you work — you approve the important changes.', 'Αποθηκεύονται καθώς δουλεύεις — εσύ εγκρίνεις τις σημαντικές αλλαγές.')}</small>
                                </div>
                                <div class="pd-card pd-life"><strong>${t('YOUR LIFE','Η ΖΩΗ ΣΟΥ')}</strong>
                                    <div class="pd-grid">${[3,4,5,6,7,8,9,10].map(starter).join('')}</div>
                                    ${[11,12,13].map(starter).join('')}
                                    <button type="button" data-action="browse">${icon('book')}${browse} →</button>
                                </div>
                            </div>
                        </div>
                        <div class="pd-answer" hidden aria-live="polite"></div>
                    </div>
                    <div class="pd-compose">${icon('paperclip')}${control('browse','book',browse)}<textarea rows="1" maxlength="500" aria-label="${ask}" placeholder="${ask}"></textarea><span>${['sliders','binoculars-fill','lightbulb-fill'].map(icon).join('')}</span>${icon('mic')}${control('send','arrow-up',t('Send message','Αποστολή μηνύματος'))}</div>
                    <div class="pd-help">${t('Enter to send · ⇧Enter new line', 'Enter για αποστολή · ⇧Enter για νέα γραμμή')}</div>
                    </div></div>
                </div>
            </div>
        </div>`;

    const find = selector => root.querySelector(selector);
    const input = find('textarea');
    const answer = find('.pd-answer');
    const start = find('.pd-start');
    const back = `<button type="button" data-action="home">← ${newChat}</button>`;
    const history = find('.pd-history');
    const toggle = find('[data-action="history"]');
    const fileFilter = find('.pd-history input');
    const chatFilter = find('.pd-search input');
    const tabs = find('.pd-tabs');
    const pinned = new Set();
    let preview = '';
    let activeChat = -1;
    function setHistory(open) {
        history.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
    }
    function dismissOverlay() {
        if (getComputedStyle(history).position === 'absolute') setHistory(false);
    }
    function renderFiles() {
        const query = fileFilter.value.trim().toLowerCase();
        const paths = Object.keys(files).filter(path => path.toLowerCase().includes(query));
        const folders = new Set(paths.filter(path => path.includes('/')).map(path => path.split('/')[0]));
        const row = path => `<button type="button" data-path="${path}" ${files[path] === null ? 'disabled title="'+t('Secret file: never opened or sent','Μυστικό αρχείο: δεν ανοίγει ούτε αποστέλλεται')+'"' : ''}>${files[path] === null ? icon('lock') : '<i></i>'}${path.split('/').pop()}</button>`;
        find('.pd-files').innerHTML = [...folders].map(folder => `<details ${query ? 'open' : ''}><summary>${icon('folder')}${folder}</summary>${paths.filter(path=>path.startsWith(folder+'/')).map(row).join('')}</details>`).join('') + paths.filter(path=>!path.includes('/')).map(row).join('');
        if (!paths.length) find('.pd-files').textContent = t('No files match','Δεν βρέθηκαν αρχεία για')+' “'+query+'”';
    }
    function renderChats() {
        const query = chatFilter.value.trim().toLowerCase();
        const matches = chats.filter(i => starters[i].slice(1).join(' ').toLowerCase().includes(query));
        find('.pd-yesterday').hidden = !matches.length;
        find('.pd-empty').hidden = !!matches.length;
        find('.pd-yesterday b').textContent = matches.length;
        find('.pd-chats').innerHTML = matches.map(i => `<button type="button" data-starter="${i}" aria-current="${i===activeChat}" title="${starters[i][1]}"><span>${starters[i][1]}</span><small>${t('21 Dec','21 Δεκ')}</small></button>`).join('');
        const label = query ? (matches.length===1 ? t('match','αποτέλεσμα') : t('matches','αποτελέσματα')) : t('chats','συνομιλίες');
        find('.pd-count').textContent = matches.length+' '+label;
    }
    function openFile(path) {
        preview = path;
        const paths = new Set(pinned);
        if (path) paths.add(path);
        tabs.hidden = !paths.size;
        tabs.innerHTML = `<button type="button" data-action="chat" aria-pressed="${!path}">${icon('chat')}Chat</button>` + [...paths].map(name => `<div><button type="button" data-path="${name}" aria-pressed="${path===name}">${name.split('/').pop()}</button><button type="button" data-close="${name}" aria-label="${t('Close','Κλείσιμο')} ${name}">×</button></div>`).join('');
        find('.pd-file').hidden = !path;
        find('.pd-file pre').textContent = files[path] || '';
        for (const selector of ['.pd-stage','.pd-compose','.pd-help']) find(selector).hidden = !!path;
    }
    fileFilter.oninput = () => { find('.pd-project').open = true; renderFiles(); };
    chatFilter.oninput = () => { find('.pd-yesterday').open = true; renderChats(); };
    setHistory(false);
    renderFiles();
    renderChats();
    function show(html, chat = -1) {
        activeChat = chat;
        renderChats();
        openFile('');
        dismissOverlay();
        start.hidden = !!html;
        answer.hidden = !html;
        answer.innerHTML = html || '';
        input.value = '';
        const target = html ? answer.querySelector('button') : start.querySelector('button');
        target.focus({preventScroll:true});
        if (target.getBoundingClientRect().top < 0) target.scrollIntoView({block:'center'});
    }
    function examples() {
        show(`${back}<strong>${browse}</strong><div class="pd-samples">${shortcuts}</div><div class="pd-grid">${starters.map((_,i) => starter(i)).join('')}</div>`);
    }
    function rankedBars() {
        const rows = [
            ['Figma', t('Design','Σχεδιασμός'), 15],
            ['Safari', t('Research','Έρευνα'), 9],
            ['Zoom', t('Meetings','Συναντήσεις'), 6]
        ];
        return `<div class="pd-visual">${rows.map(([app,task,hours],i) => `
            <div class="pd-bar"><span>${i+1}</span><div><b>${app}</b> · ${task}
            <div class="pd-track"><div style="width:${hours/15*100}%"></div></div></div>
            <b>${hours} ${t('h','ώρες')}</b></div>`).join('')}</div>`;
    }
    function heatmap() {
        const days = t('Mon Tue Wed Thu Fri Sat Sun','Δευ Τρί Τετ Πέμ Παρ Σάβ Κυρ').split(' ');
        const hours = [8,9,10,11,12,13,14,15,16,17];
        const minutes = [
            [12,34,41,26,10,5,21,30,18,8], [19,58,56,39,12,0,23,32,14,4],
            [8,33,40,28,16,8,18,27,42,18], [18,43,47,37,8,0,27,36,23,9],
            [5,24,32,21,7,0,16,21,10,0], [0,0,5,12,3,0,0,0,0,0], [0,0,0,0,0,0,6,9,0,0]
        ];
        const cells = minutes.map((row,d) => `<span>${days[d]}</span>` + row.map((value,h) => {
            const label = `${days[d]} ${hours[h]}:00 · ${value} ${t('min','λεπτά')}`;
            return `<button type="button" data-cell="${label}" aria-label="${label}" style="--weight:${value/60}"></button>`;
        }).join('')).join('');
        return `<div class="pd-visual"><b>${t('Average minutes per hour · Last four weeks','Μέσος χρόνος σε λεπτά ανά ώρα · Τελευταίες τέσσερις εβδομάδες')}</b>
            <div class="pd-heat"><span></span>${hours.map(hour=>`<span>${hour}</span>`).join('')}${cells}</div>
            <div class="pd-scale">${t('Less','Λιγότερο')}<i></i>${t('More','Περισσότερο')}</div>
            <output>${t('Select a square to see the time.', 'Διάλεξε τετράγωνο για να δεις τον χρόνο.')}</output></div>`;
    }
    // Fixed sample diagrams only. Never interpret text from the composer as markup.
    function diagram(mermaid) {
        const steps = [t('Brief','Στόχος'), t('Design','Σχέδιο'), t('Review','Έλεγχος'), t('Launch','Έκδοση')];
        const nodes = steps.map((label,i) => `<g transform="translate(${i*140} 22)">
  <rect x="1" y="1" width="106" height="50" rx="10" fill="var(--soft)" stroke="var(--blue)"/>
  <text x="54" y="32" text-anchor="middle" fill="currentColor" font-size="17">${label}</text>
  ${i<3 ? '<path d="M108 26h29m-7-6 7 6-7 6" fill="none" stroke="currentColor" stroke-width="2"/>' : ''}</g>`).join('');
        const picture = mermaid ? `<svg viewBox="0 0 530 96" role="img" aria-label="${steps.join(' → ')}">${nodes}</svg>` :
`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 210" role="img" aria-label="${t('Sunrise over the mountains','Ανατολή στα βουνά')}">
  <rect width="480" height="210" rx="16" fill="#172843"/>
  <circle cx="264" cy="99" r="60" fill="#ffbc6c"/>
  <path d="M0 130 102 48 216 143 365 68 480 131V194H0Z" fill="#698caa"/>
  <path d="M0 96 186 173 330 116 480 161V194H0Z" fill="#35667a"/>
  <path d="M0 164 112 131 286 184 480 111V194Q480 210 464 210H16Q0 210 0 194Z" fill="#174453"/>
</svg>`;
        const source = mermaid ? 'flowchart LR'+String.fromCharCode(10)+'    '+steps.map((label,i)=>'ABCD'[i]+'['+label+']').join(' --> ') : picture;
        show(`${back}<div class="pd-bubble">${mermaid ? t('Show the project stages as a Mermaid diagram.', 'Δείξε τα στάδια του έργου σε διάγραμμα Mermaid.') : t('Draw a mountain sunrise in SVG.', 'Σχεδίασε μια ανατολή στα βουνά σε SVG.')}</div>
            <strong>${mark}PUKNO</strong><div class="pd-visual">
            <div class="pd-switch"><b>${mermaid ? 'mermaid' : 'svg'}</b>
            <button type="button" data-action="rendered" aria-pressed="true">${t('Rendered','Απεικόνιση')}</button>
            <button type="button" data-action="source" aria-pressed="false">${t('Source','Κώδικας')}</button></div>
            <div class="pd-picture">${picture}</div><pre hidden></pre></div>${more}`);
        answer.querySelector('pre').textContent = source;
    }
    const more = `<button type="button" data-action="browse">${icon('book')}${browse} →</button>`;
    function reply(i) {
        if (i === 14 || i === 15) return diagram(i === 14);
        const chart = i === 11 ? rankedBars() : i === 13 ? heatmap() : '';
        show(`${back}<div class="pd-bubble">${starters[i][1]}</div><strong>${mark}PUKNO</strong>${starters[i][2]}${chart}${more}`, i);
    }
    function inspectCell(event) {
        const cell = event.target.closest('[data-cell]');
        if (cell) answer.querySelector('output').textContent = cell.dataset.cell;
    }
    answer.addEventListener('pointerover', inspectCell);
    answer.addEventListener('focusin', inspectCell);
    answer.addEventListener('click', inspectCell);
    function send() {
        const query = input.value.trim().toLowerCase();
        if (!query) return input.focus();
        const sample = samples.find(([,label]) => query === label.toLowerCase());
        if (sample) return reply(sample[0]);
        const match = starters.findIndex(([,label]) => label.toLowerCase() === query);
        if (match >= 0) return reply(match);
        examples();
        answer.querySelector('strong').textContent = t('This preview uses sample questions. Choose one to try it.', 'Η προεπισκόπηση χρησιμοποιεί έτοιμες ερωτήσεις. Διάλεξε μία για δοκιμή.');
    }
    input.addEventListener('keydown', event => {
        if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
            event.preventDefault();
            send();
        }
    });
    root.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        const {path, close} = button.dataset;
        if (path && files[path] != null) {
            if (event.metaKey || event.ctrlKey) {
                openFile('');
                input.setRangeText('@'+path+' ', input.selectionStart, input.selectionEnd, 'end');
                input.focus();
            } else {
                if (event.detail === 2) pinned.add(path);
                openFile(path);
            }
            dismissOverlay();
            return;
        }
        if (close) {
            pinned.delete(close);
            openFile(preview === close ? '' : preview);
            return;
        }
        if (button.dataset.starter !== undefined) return reply(Number(button.dataset.starter));
        switch (button.dataset.action) {
            case 'source':
            case 'rendered': {
                const source = button.dataset.action === 'source';
                answer.querySelector('.pd-picture').hidden = source;
                answer.querySelector('pre').hidden = !source;
                answer.querySelectorAll('.pd-switch button').forEach(item => item.setAttribute('aria-pressed', item === button));
                break;
            }
            case 'theme': button.setAttribute('aria-pressed', root.classList.toggle('pd-dark')); break;
            case 'history': setHistory(history.hidden); break;
            case 'chat': openFile(''); break;
            case 'sidebar': button.setAttribute('aria-pressed', root.classList.toggle('pd-toggle')); break;
            case 'home': show(''); break;
            case 'browse': examples(); break;
            case 'send': send(); break;
        }
    });
})();
}
