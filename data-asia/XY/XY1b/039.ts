import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ニダンギル" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "進化して ２本に 分裂した。 テレパシーで 会話して 連係攻撃で 敵を 切り刻む。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトツキ" },

	attacks: [
		{
			name: { ja: "にだんぎり" },
			damage: "30×",
			cost: ["Metal", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564466,
				tcgplayer: 603159,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564466,
				tcgplayer: 603159,
			},
		},
	],
	rarity: "Common",
	dexId: [680],
}

export default card
