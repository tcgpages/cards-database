import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "サイホーン" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "頭は 悪いが 力が 強く 高層ビルも 体当たりで コナゴナに 粉砕する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ディグアウト" },
			damage: 10,
			cost: ["Fighting"],
			effect: { ja: "自分の山札を上から1枚トラッシュし、そのカードが闘エネルギーなら、このポケモンにつける。" },
		},
		{
			name: { ja: "つのドリル" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564458,
				tcgplayer: 603186,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564458,
				tcgplayer: 603186,
			},
		},
	],
	rarity: "Common",
	dexId: [111],
}

export default card
