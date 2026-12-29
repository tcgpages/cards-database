import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "グレイシア" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "体温を コントロールすることで 周囲の 空気を 凍らせて ダイヤモンドダストを 降らせる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "ふぶき" },
			damage: 30,
			cost: ["Water"],
			effect: { ja: "相手のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "アイスエッジ" },
			damage: "60+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564074,
				tcgplayer: 603467,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564074 },
		},
	],
	rarity: "Uncommon",
	dexId: [471],
}

export default card
