import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "ゲッコウガ" },
	illustrator: "MPC Film",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "水を 圧縮して 手裏剣を 作り出す。 高速回転させて 飛ばすと 金属も 真っ二つ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゲコガシラ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "かわりみのじゅつ" },
			effect: { ja: "このポケモンがワザのダメージを受けるとき、自分はコインを1回投げる。オモテなら、このポケモンはそのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "みだれしゅりけん" },
			cost: ["Water", "Water"],
			effect: { ja: "相手のポケモン2匹に、それぞれ50ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596451 },
		},
	],
	regulationMark: "C",
	rarity: "Uncommon",
	dexId: [658],
}

export default card
