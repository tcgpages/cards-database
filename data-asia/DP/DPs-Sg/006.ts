import { Card } from "../../../interfaces"
import Set from "../DPs-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ヨノワール" },
	illustrator: "Tomoaki Imakuni",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],
	stage: "Stage2",
	evolveFrom: { ja: "サマヨール" },
	level: 47,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "れいき" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、ポケモンチェックのたび、エネルギーがついている相手のポケモン全員に、ダメージカウンターを、それぞれ1個ずつのせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ダークミスト" },
			damage: "60+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手にダメージカウンターが2個以上のっているなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+30" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 690551 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690551,
				tcgplayer: 609088,
			},
		},
	],
	rarity: "None",
	dexId: [477],
}

export default card
