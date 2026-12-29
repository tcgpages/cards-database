import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ホイーガ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "硬い 殻に 守られている。 タイヤのように 回転して 敵に 激しく 体当たりする。" },
	stage: "Stage1",
	evolveFrom: { ja: "フシデ" },

	attacks: [
		{
			name: { ja: "れんぞくころがり" },
			damage: "30×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564452,
				tcgplayer: 603201,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564452,
				tcgplayer: 603201,
			},
		},
	],
	rarity: "Common",
	dexId: [544],
}

export default card
