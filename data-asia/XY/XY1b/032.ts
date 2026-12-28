import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "サイドン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "全身を よろいのような 皮膚で 守っている。 ２０００度の マグマの 中でも 生きられる。" },
	stage: "Stage1",
	evolveFrom: { ja: "サイホーン" },

	attacks: [
		{
			name: { ja: "つのドリル" },
			damage: 50,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
		{
			name: { ja: "マッドマウンテン" },
			cost: ["Fighting", "Fighting", "Fighting", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてオモテなら、このポケモンにのっているダメカンの数ぶん、相手の山札を上からトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564459,
				tcgplayer: 603185,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564459,
				tcgplayer: 603185,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [112],
}

export default card
