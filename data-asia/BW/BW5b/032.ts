import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "スカンプー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "おしりから飛ばす くさい 汁の においは 半径２キロに 広がり まわりの ポケモンは いなくなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アシッドボム" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569106,
				tcgplayer: 601511,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569106 },
		},
	],
	rarity: "Common",
	dexId: [434],
}

export default card
