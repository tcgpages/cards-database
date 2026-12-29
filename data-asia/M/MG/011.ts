import { Card } from "../../../interfaces"
import Set from "../MG"

const card: Card = {
	set: Set,
	name: { ja: "パルスワン" },
	illustrator: "Orca",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],

	description: { ja: "電気の 力で 脚力を  増強。 トップスピードは  時速 ９０キロを 軽く 超える。" },
	stage: "Stage1",
	evolveFrom: { ja: "ワンパチ" },

	attacks: [
		{
			name: { ja: "エレキラン" },
			damage: "70+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、70ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 732897 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [836],
}

export default card
