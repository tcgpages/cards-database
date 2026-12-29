import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ガラル ネギガナイト" },
	illustrator: "You Iribi",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "歴戦を 生き抜いた ものが この姿に 進化する。 ネギが 枯れるとき 戦場を 去る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガラル カモネギ" },

	attacks: [
		{
			name: { ja: "つきさす" },
			damage: 40,
			cost: ["Fighting"],
		},
		{
			name: { ja: "スターアサルト" },
			damage: 180,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "このワザを使ったなら、このポケモンは、バトル場をはなれるまで「スターアサルト」が使えない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570226 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [865],
}

export default card
