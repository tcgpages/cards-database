import { Card } from "../../../interfaces"
import Set from "../CP5"

const card: Card = {
	set: Set,
	name: { ja: "ケルディオ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "覚悟を 決めることで 全身に 力が みなぎって 素早くなり 飛び跳ねると 残像が みえる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "せいぎのこころ" },
			effect: { ja: "このポケモンが使うワザの、相手の悪ポケモンへのダメージは「+50」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "せいなるつるぎ" },
			damage: 100,
			cost: ["Water", "Water", "Water"],
			effect: { ja: "次の自分の番、このポケモンは「せいなるつるぎ」が使えない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 560387,
				tcgplayer: 606035,
			},
		},
	],
	rarity: "None",
	dexId: [647],
}

export default card
