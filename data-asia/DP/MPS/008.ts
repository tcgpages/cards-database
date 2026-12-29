import { Card } from "../../../interfaces"
import Set from "../MPS"

const card: Card = {
	set: Set,
	name: { ja: "裂空の訪問者デオキシス" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "じょうきょうにより さまざまなフォルムに すがたをかえる。 すぐれた じこさいせいのうりょくをもつ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じこさいせい" },
			cost: ["Psychic"],
			effect: { ja: "自分の超エネルギーを1個トラッシュし、自分のダメージカウンターを4個とる。" },
		},
		{
			name: { ja: "サイコブースト" },
			damage: 60,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "次の自分の番、このワザのダメージは「30」になる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 566548 },
		},
	],
	rarity: "None",
	dexId: [386],
}

export default card
