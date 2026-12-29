import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ドリュウズ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "地下 １００メートルに 迷路の ような 巣穴を 作る。 地下鉄の トンネルに 穴を 開けてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "モグリュー" },

	attacks: [
		{
			name: { ja: "トンネルホール" },
			cost: ["Fighting"],
			effect: { ja: "相手のベンチポケモンを1匹選び、30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ほりあてアタック" },
			damage: 50,
			cost: ["Fighting", "Fighting"],
			effect: { ja: "自分のトラッシュから好きなカードを1枚選び、相手に見せてから、手札に加える。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569274,
				tcgplayer: 601384,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [530],
}

export default card
