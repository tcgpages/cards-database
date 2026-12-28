import { Card } from "../../../interfaces"
import Set from "../BKR"

const card: Card = {
	set: Set,
	name: { ja: "グレイシア" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "体温を コントロールすることで 周囲の 空気を 凍らせて ダイヤモンドダストを 降らせる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "エネリフレクト" },
			damage: 40,
			cost: ["Water", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、ベンチポケモンにつけ替える。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604691,
				cardmarket: 569388,
			},
		},
	],
	rarity: "None",
	dexId: [471],
}

export default card
