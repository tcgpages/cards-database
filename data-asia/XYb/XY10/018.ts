import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "グレイシアEX" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 170,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "きずにかみつく" },
			damage: "20+",
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
		{
			name: { ja: "クリスタルレイ" },
			damage: 70,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンは「進化ポケモン」からワザのダメージを受けない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562960,
				tcgplayer: 602902,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562960 },
		},
	],
	rarity: "Double rare",
	dexId: [471],
}

export default card
