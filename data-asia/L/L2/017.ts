import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "サンダース" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "さいぼうが だしている よわい でんきを ひとまとめにして きょうりょくな でんげきを はなつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "こうそくいどう" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "マッハボルト" },
			damage: 70,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669017,
				tcgplayer: 608811,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669017 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669017 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669017 },
		},
	],
	rarity: "Uncommon",
	dexId: [135],
}

export default card
