import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ネイティオ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "ほとんど 動かず 鳴きもせず じっとするのは 過去と 未来を 見ているからだと 信じられている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ネイティ" },

	attacks: [
		{
			name: { ja: "みらいよち" },
			cost: ["Colorless"],
			effect: { ja: "自分または相手の山札を上から5枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
		},
		{
			name: { ja: "ストレスアイ" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手の手札を見て、その中のトレーナーズを1枚選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563634,
				tcgplayer: 603894,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563634,
				tcgplayer: 603894,
			},
		},
	],
	rarity: "Common",
	dexId: [178],
}

export default card
