import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "プクリンGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Fairy"],
	stage: "Stage1",
	evolveFrom: { ja: "プリン" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "ころがりラッシュ" },
			damage: "100+",
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージ追加。" },
		},
		{
			name: { ja: "ラブリースターGX" },
			damage: 130,
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "このポケモンのHPを、すべて回復する。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564726,
				tcgplayer: 596484,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [40],
}

export default card
