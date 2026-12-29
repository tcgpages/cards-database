import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ライボルト" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "たてがみから ほうでんしている。 ずじょうに かみなりぐもを つくり いなずまを おとして こうげきする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラクライ" },
	level: 38,

	attacks: [
		{
			name: { ja: "ライトニングツイスター" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "自分の基本エネルギー×20ダメージ。" },
		},
		{
			name: { ja: "ビリビリ" },
			damage: 70,
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: { ja: "相手と同じタイプの相手のベンチポケモン全員にも、それぞれ20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699045,
				tcgplayer: 605832,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699045,
				tcgplayer: 605832,
			},
		},
	],
	rarity: "Rare",
	dexId: [310],
}

export default card
