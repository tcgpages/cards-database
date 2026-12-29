import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "ほほの でんきぶくろに たまった でんきが さいだいりょうに なると りょうみみは まっすぐ のびる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },

	attacks: [
		{
			name: { ja: "アイアンテール" },
			damage: "30×",
			cost: ["Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテ×30ダメージ。" },
		},
		{
			name: { ja: "10まんボルト" },
			damage: 100,
			cost: ["Lightning", "Lightning"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670026,
				tcgplayer: 608268,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670026 },
		},
	],
	rarity: "Holo Rare",
	dexId: [26],
}

export default card
