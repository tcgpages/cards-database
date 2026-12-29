import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "コフーライ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "硬い 体は とりポケモンの クチバシでも 傷ひとつ つかない。 粉を まき散らして 防戦する。" },
	stage: "Stage1",
	evolveFrom: { ja: "コフキムシ" },

	attacks: [
		{
			name: { ja: "まもる" },
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563325,
				tcgplayer: 604046,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563325 },
		},
	],
	rarity: "Common",
	dexId: [665],
}

export default card
