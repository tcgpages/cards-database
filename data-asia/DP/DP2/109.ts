import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "トリデプス" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: { ja: "しょうめんからの こうげきは すべて はねかえす。くさや きのみを たべる おとなしい せいかく。" },
	stage: "Stage2",
	evolveFrom: { ja: "タテトプス" },
	level: 51,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ぼうへき" },
			effect: { ja: "自分のベンチポケモン全員は、相手のワザによるダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "いかりのしかえし" },
			damage: 60,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "前の相手の番に、自分がワザによるダメージを受けていたなら、相手のベンチポケモン1匹にも、40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+40" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699103,
				tcgplayer: 605807,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699103,
				tcgplayer: 605807,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [411],
}

export default card
