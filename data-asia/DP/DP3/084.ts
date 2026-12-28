import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ミノマダム すなちのミノ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "ミノムッチから しんかしたとき ミノが からだの いちぶに なった。 いっしょう ミノを ぬぐことはない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミノムッチ すなちのミノ" },
	level: 37,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "すなちのミノ" },
			effect: { ja: "このポケモンは、相手のワザによる効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "おしたおす" },
			damage: "40+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分の闘エネルギー×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698858,
				tcgplayer: 606000,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698858,
				tcgplayer: 606000,
			},
		},
	],
	rarity: "Rare",
	dexId: [413],
}

export default card
