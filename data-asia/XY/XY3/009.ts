import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "アギルダー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "重い 殻を 脱いだために 身軽になった。 まるで 忍者のような 身のこなしで 戦う。" },
	stage: "Stage1",
	evolveFrom: { ja: "チョボマキ" },

	attacks: [
		{
			name: { ja: "しゅうげき" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "この番、このポケモンが「チョボマキ」から進化していたなら、40ダメージを追加。" },
		},
		{
			name: { ja: "ざんぞうぎり" },
			damage: 40,
			cost: ["Grass", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンがワザのダメージを受けるとき、自分はコインを1回投げる。オモテなら、このポケモンはそのダメージを受けない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564064,
				tcgplayer: 603439,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564064 },
		},
	],
	rarity: "Common",
	dexId: [617],
}

export default card
