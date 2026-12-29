import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "ブリガロン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 150,
	types: ["Grass"],

	description: { ja: "体当たりで ５０トンの 戦車を ひっくり返す パワー。 自分が 盾となって 仲間を 守る。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハリボーグ" },

	attacks: [
		{
			name: { ja: "ニードルアーム" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ローリングアタック" },
			damage: "80+",
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564558 },
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 606186 },
		},
	],
	rarity: "None",
	dexId: [652],
}

export default card
