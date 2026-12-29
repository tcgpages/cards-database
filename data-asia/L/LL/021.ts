import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "ジュペッタ" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "カゲボウズ" },

	attacks: [
		{
			name: { ja: "ロストクラッシュ" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手のポケモンについているエネルギーを1個、ロストゾーンにおく。" },
		},
		{
			name: { ja: "ブレイクダウン" },
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手の手札の枚数ぶんのダメカンを、相手のバトルポケモンにのせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668955,
				tcgplayer: 608640,
			},
		},
	],
	rarity: "Rare",
	dexId: [354],
}

export default card
