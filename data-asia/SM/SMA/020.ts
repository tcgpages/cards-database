import { Card } from "../../../interfaces"
import Set from "../SMA"

const card: Card = {
	set: Set,
	name: { ja: "スリーパー" },
	illustrator: "OOYAMA",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "出会った者を 取りあえず 眠らせ その夢を 味見。 いい夢を 見ていたら そのまま 連れ去る。" },
	stage: "Stage1",
	evolveFrom: { ja: "スリープ" },

	attacks: [
		{
			name: { ja: "ヨガのポーズ" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×10ダメージ追加。" },
		},
		{
			name: { ja: "さいみんはどう" },
			damage: 70,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565172 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [97],
}

export default card
