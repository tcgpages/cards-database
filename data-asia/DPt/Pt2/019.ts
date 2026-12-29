import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "フローゼルGL" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Basic",
	level: 37,

	attacks: [
		{
			name: { ja: "せんどう" },
			cost: [],
			effect: { ja: "自分のトラッシュの「サポーター」を2枚まで選び、相手プレイヤーに見せてから、手札に加える。" },
		},
		{
			name: { ja: "おおなみ" },
			damage: 50,
			cost: ["Water", "Water"],
			effect: { ja: "次の自分の番、自分は「おおなみ」を使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678099,
				tcgplayer: 607170,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678099,
				tcgplayer: 607170,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [419],
	suffix: "SP",
}

export default card
