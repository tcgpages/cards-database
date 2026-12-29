import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "エモンガEX" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "エネグライド" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から雷エネルギーを1枚選び、このポケモンにつける。そして山札を切る。つけた場合、このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "エレクトロクラッシュ" },
			damage: "60+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについているエネルギーを1個選び、トラッシュしてよい。その場合、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564489,
				tcgplayer: 603164,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564489,
				tcgplayer: 603164,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [587],
}

export default card
