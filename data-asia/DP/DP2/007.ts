import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "メガニウム" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "メガニウムが はきだす いきには かれた くさばなを よみがえらせる ふしぎな ちからが ひめられている。" },
	stage: "Stage2",
	evolveFrom: { ja: "ベイリーフ" },
	level: 48,

	attacks: [
		{
			name: { ja: "ウルトラパウダー" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "コインを3回投げる。1回目がオモテなら、相手をどくにする。2回目がオモテなら、相手をやけどにする。3回目がオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "かじばのいちげき" },
			damage: "60+",
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "相手の場に炎ポケモンがいるなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699001,
				tcgplayer: 605806,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699001,
				tcgplayer: 605806,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [154],
}

export default card
