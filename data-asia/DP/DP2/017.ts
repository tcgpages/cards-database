import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ユキノオー" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "まんねんゆきの つもる やまで くらし ブリザードを まきおこす。 ゆきおとこの しょうたいだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ユキカブリ" },
	level: 40,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "まんねんゆき" },
			effect: { ja: "このポケモンが、バトル場で相手のワザによるダメージを受けたとき（このポケモンのHPがなくなっても）、そのワザを使ったポケモンをねむりにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "ブリザード" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモン全員に、ダメージカウンターを、それぞれ1個ずつのせる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699011,
				tcgplayer: 605824,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699011,
				tcgplayer: 605824,
			},
		},
	],
	rarity: "Rare",
	dexId: [460],
}

export default card
