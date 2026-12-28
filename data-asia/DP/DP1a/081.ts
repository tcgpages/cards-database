import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "スカタンク" },
	illustrator: "Hiroaki Ito",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "しっぽの さきから ひどい においの えきたいを とばして こうげきする。ひきょりは 50メートルいじょう。" },
	stage: "Stage1",
	evolveFrom: { ja: "スカンプー" },
	level: 36,

	attacks: [
		{
			name: { ja: "やつあたり" },
			cost: ["Darkness", "Darkness"],
			effect: { ja: "ダメージカウンターがのっていない相手のポケモン1匹に、30ダメージ。" },
		},
		{
			name: { ja: "どくどくガス" },
			damage: 30,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくにする。ポケモンチェックのとき、このどくでのせるダメージカウンターの数は2個になる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699383,
				tcgplayer: 605687,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699383,
				tcgplayer: 605687,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [435],
}

export default card
