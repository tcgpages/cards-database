import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "マッギョ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "相手が しびれてくれないときは 予想外の すばやさで 体を くねらせ 飛び跳ね 逃げるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "メロメロ" },
			cost: ["Fighting"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "どろかけ" },
			damage: 70,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567610,
				tcgplayer: 602861,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [618],
}

export default card
