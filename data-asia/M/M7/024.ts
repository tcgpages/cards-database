import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "パモット" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "手のひらで 打撃を 加えつつ 肉球で 電撃を 浴びせる 独特の 格闘技を 使う。" },
	stage: "Stage1",
	evolveFrom: { ja: "パモ" },

	attacks: [
		{
			name: { ja: "アサルトボルト" },
			damage: "50+",
			cost: ["Lightning", "Lightning"],
			effect: { ja: "相手のバトルポケモンに「ポケモンのどうぐ」がついているなら、80ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735189 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [922],
}

export default card
