import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ラプラス" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "ひとや ポケモンを せなかに のせて うみを わたることが だいすき。 ひとの ことばを りかいできる。" },
	stage: "Basic",
	level: 47,

	attacks: [
		{
			name: { ja: "はこびこむ" },
			cost: ["Water"],
			effect: { ja: "自分の山札から、「ポケモンのどうぐ」と「サポーター」と「基本エネルギー」を、それぞれ1枚ずつ選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "スプラッシュ" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698607,
				tcgplayer: 606848,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698607,
				tcgplayer: 606848,
			},
		},
	],
	rarity: "Rare",
	dexId: [131],
}

export default card
