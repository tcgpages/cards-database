import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ナッシー" },
	illustrator: "Dsuke",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "ごくまれに 頭の どれか ひとつが 地面に 落ちると タマタマになって 動きだすという。" },
	stage: "Stage1",
	evolveFrom: { ja: "タマタマ" },

	attacks: [
		{
			name: { ja: "メガドレイン" },
			damage: 50,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "ソーラービーム" },
			damage: 130,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801232,
				tcgplayer: 630159,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [103],
}

export default card
