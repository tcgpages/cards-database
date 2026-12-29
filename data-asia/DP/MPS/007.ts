import { Card } from "../../../interfaces"
import Set from "../MPS"

const card: Card = {
	set: Set,
	name: { ja: "七夜のジラーチ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "せんねんに いちどだけ めをさまして にんげんのねがいを かなえてくれるという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みらいよち" },
			cost: ["Colorless"],
			effect: { ja: "自分または相手の山札のカードを上から5枚見て、好きな順番に入れ替えて、その山札の上にもどす。" },
		},
		{
			name: { ja: "はめつのねがい" },
			cost: ["Metal", "Metal", "Metal"],
			effect: { ja: "自分のエネルギーをすべてトラッシュ。次の相手の番の終わりに、このワザを受けた相手はきぜつする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 566547,
				tcgplayer: 613781,
			},
		},
	],
	rarity: "None",
	dexId: [385],
}

export default card
