import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "サナギラス" },
	illustrator: "Sekio",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "殻に 被われているが 自由に 飛びまわれる。 硬さと 速さを もつので 破壊力 抜群だ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヨーギラス" },

	attacks: [
		{
			name: { ja: "すなしぶき" },
			damage: 20,
			cost: ["Fighting"],
		},
		{
			name: { ja: "ロケットしんか" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンから進化するカードを、自分の山札から1枚選び、このポケモンにのせて進化させる。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570314 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [247],
}

export default card
