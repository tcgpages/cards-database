import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ランドロスEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ハンマーヘッド" },
			damage: 30,
			cost: ["Fighting"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "だいちのさばき" },
			damage: "80+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについている闘エネルギーをすべてトラッシュしてよい。その場合、70ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568759,
				tcgplayer: 601590,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 568759 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [645],
}

export default card
