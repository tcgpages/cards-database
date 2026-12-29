import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ドンカラス" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "よるになると かつどうを はじめる。 たくさんの ヤミカラスを ひきつれ むれを つくることで しられる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤミカラス" },
	level: 42,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "やみのいでんし" },
			effect: {
				ja: "自分の「ヤミカラス」は、このポケモンの持つワザを、ワザエネルギーなしで使うことができる。ただし、このポケモンに、そのワザぶんのワザエネルギーがついていなければ使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "くろいはばたき" },
			damage: 50,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699097,
				tcgplayer: 605810,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699097,
				tcgplayer: 605810,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [430],
}

export default card
