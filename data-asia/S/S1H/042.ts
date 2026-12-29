import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ゾウドウ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],

	description: { ja: "力仕事なら お任せ。 銅の 体は 雨で 錆び 鮮やかな 緑に 変わる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふみつけ" },
			damage: "20+",
			cost: ["Metal", "Metal"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568444 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [878],
}

export default card
