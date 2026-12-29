import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ゼルネアス" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 130,
	types: ["Fairy"],

	description: { ja: "頭の ツノが 七色に 輝くとき 永遠の 命を 分け与えると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ジオコントロール" },
			cost: ["Fairy"],
			effect: { ja: "自分のベンチポケモンを2匹選び、山札から妖エネルギーを、選んだポケモンにそれぞれ1枚ずつつける。そして山札を切る。" },
		},
		{
			name: { ja: "にじのやり" },
			damage: 100,
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562659,
				tcgplayer: 603262,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562659 },
		},
	],
	rarity: "Rare",
	dexId: [716],
}

export default card
