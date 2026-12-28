import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ムーランド" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],

	description: { ja: "吹雪で 閉ざされた 山に 入り 遭難した 人を 助ける。 長い 毛が 寒さを 防ぐ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハーデリア" },

	attacks: [
		{
			name: { ja: "かみちぎる" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが「ポケモンEX」なら、60ダメージを追加。" },
		},
		{
			name: { ja: "ワイルドバーク" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564541,
				tcgplayer: 603129,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564541,
				tcgplayer: 603129,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [508],
}

export default card
