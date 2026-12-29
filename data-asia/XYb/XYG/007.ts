import { Card } from "../../../interfaces"
import Set from "../XYG"

const card: Card = {
	set: Set,
	name: { ja: "メレシー" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "生まれてから 数億年の間 地底で 眠っていた。 洞窟を 掘ると たまに 出てくる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "しんぴのまもり" },
			effect: { ja: "このポケモンは、相手の「ポケモンEX」からワザのダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "パワージェム" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562929,
				tcgplayer: 605405,
			},
		},
	],
	rarity: "None",
	dexId: [703],
}

export default card
