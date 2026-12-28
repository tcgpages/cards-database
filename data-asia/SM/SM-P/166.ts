import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "クレセリア" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "クレセリアの 羽を 持って 寝ると 楽しい 夢が 見られると いう。 三日月の化身と 呼ばれている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みかづきがえし" },
			cost: ["Psychic"],
			effect: { ja: "このポケモンについているエネルギーを、1個トラッシュする。その後、おたがいのバトルポケモンにのっているダメカンを、すべてのせ替える。" },
		},
		{
			name: { ja: "サイコキネシス" },
			damage: "60+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598243,
				cardmarket: 469354,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [488],
}

export default card
