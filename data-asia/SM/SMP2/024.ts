import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "ケッキング" },
	illustrator: "Framestore",
	category: "Pokemon",
	hp: 180,
	types: ["Colorless"],

	description: { ja: "世界一 ぐうたらな ポケモン。 手が 届く 範囲の エサを 食べつくすと 居場所を 変える。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヤルキモノ" },

	attacks: [
		{
			name: { ja: "なげとばす" },
			damage: 150,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596463 },
		},
	],
	regulationMark: "C",
	rarity: "Common",
	dexId: [289],
}

export default card
