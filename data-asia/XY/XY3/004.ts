import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ヘラクロスEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Grass"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ガードプレス" },
			damage: 40,
			cost: ["Grass", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
		{
			name: { ja: "ギガパワー" },
			damage: "80+",
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "のぞむなら、40ダメージを追加してよい。その場合、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564059,
				tcgplayer: 603477,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564059 },
		},
	],
	rarity: "Double rare",
	dexId: [214],
}

export default card
