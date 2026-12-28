import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "メタング" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "２匹の ダンバルが 連結し サイコパワーは ２倍に。 ただし 賢さ自体は 変わっていない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ダンバル" },

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "コアビーム" },
			damage: 80,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "このポケモンについている鋼エネルギーを、1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564959,
				tcgplayer: 599297,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [375],
}

export default card
