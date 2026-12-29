import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ムゲンダイナVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 340,
	types: ["Darkness"],
	stage: "VMAX",
	evolveFrom: { ja: "ムゲンダイナV" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ムゲンゾーン" },
			effect: {
				ja: "自分の場のポケモン全員が悪タイプならはたらく。自分のベンチに出せる悪ポケモンの数は8匹になり、別のタイプは場に出せない。（この特性がはたらかなくなったとき、ベンチが5匹になるまでトラッシュする。）",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ドレッドエンド" },
			damage: "30×",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "自分の場の悪ポケモンの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568771 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [890],
}

export default card
