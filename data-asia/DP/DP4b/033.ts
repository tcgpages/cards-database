import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "エーフィ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "たいもうは ビロードの つやと はだざわり。サイコパワーを つかう とき ひたいの たまが かがやく。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	level: 44,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "サンライトヴェール" },
			effect: {
				ja: "自分の場の「イーブイから進化するポケモン」全員の最大HPは、それぞれ「20」ずつ大きくなる。自分の場で、すでに別の「サンライトヴェール」がはたらいているなら、このボディーははたらかない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "あさのひざし" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分のエネルギーを1個、自分のベンチポケモンにつけ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698623,
				tcgplayer: 606830,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698623 },
		},
	],
	rarity: "Rare",
	dexId: [196],
}

export default card
