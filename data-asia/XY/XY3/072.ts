import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "オンバーン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Dragon"],

	description: { ja: "月明かりすら ない 闇夜を 飛び 油断している 獲物を 襲う。 暗闇の 戦いでは 無敵だ。" },
	stage: "Stage1",
	evolveFrom: { ja: "オンバット" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "エコロケーション" },
			effect: { ja: "このポケモンがワザのダメージを受けるとき、自分はコインを1回投げる。オモテなら、このポケモンはそのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ばくおんぱ" },
			cost: ["Psychic", "Darkness", "Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564127,
				tcgplayer: 603509,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564127 },
		},
	],
	rarity: "Rare",
	dexId: [715],
}

export default card
