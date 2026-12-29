import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "バオッキー" },
	illustrator: "0313",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "興奮すると 頭や 尻尾から 火の粉が 舞いあがって 熱くなる。 なぜか 甘いものが 大好物。" },
	stage: "Stage1",
	evolveFrom: { ja: "バオップ" },

	attacks: [
		{
			name: { ja: "ほのお" },
			damage: 30,
			cost: ["Fire"],
		},
		{
			name: { ja: "ギガインパクト" },
			damage: 110,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568719 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [514],
}

export default card
