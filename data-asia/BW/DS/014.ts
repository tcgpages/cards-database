import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "オノンド" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 70,
	types: ["Dragon"],

	description: { ja: "折れた キバは 生え変わらないので 戦いが 終わると 河原の 岩で キバを 丹念に 磨く。" },
	stage: "Stage1",
	evolveFrom: { ja: "キバゴ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ガッツ" },
			effect: { ja: "このポケモンが特殊状態なら、このポケモンが使うワザのダメージは「+40」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ドラゴンクロー" },
			damage: 60,
			cost: ["Fighting", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569201,
				tcgplayer: 602835,
			},
		},
	],
	rarity: "None",
	dexId: [611],
}

export default card
