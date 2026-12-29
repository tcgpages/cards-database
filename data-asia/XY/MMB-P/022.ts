import { Card } from "../../../interfaces"
import Set from "../MMB-P"

const card: Card = {
	set: Set,
	name: { ja: "ゼルネアス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Fairy"],

	description: { ja: "永遠の 命を 分け与えると 言われている。 樹木の 姿で １０００年 眠り 復活する。" },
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
			type: "normal",
			thirdParty: {
				cardmarket: 792450,
				tcgplayer: 606401,
			},
		},
	],
	rarity: "None",
	dexId: [716],
}

export default card
