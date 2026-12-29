import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "ジャローダ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "ジャローダの 気高い ひとみで 射すくめられても 平気な 強い 相手にだけ 本気を だす。" },
	stage: "Stage2",
	evolveFrom: { ja: "ジャノビー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ロイヤルガーデン" },
			effect: { ja: "このポケモンに草エネルギーがついているなら、このポケモンのにげるために必要なエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ソーラービーム" },
			damage: 80,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567601,
				tcgplayer: 602853,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [497],
}

export default card
