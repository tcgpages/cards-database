import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ゴルバット" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "ひとや ポケモンの けつえきが だいこうぶつ。くびすじの けっかんを ねらい よぞらを とびまわる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ズバット" },
	level: 22,

	attacks: [
		{
			name: { ja: "パルスサーチ" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "相手の手札を見る。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699052,
				tcgplayer: 605872,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699052,
				tcgplayer: 605872,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [42],
}

export default card
