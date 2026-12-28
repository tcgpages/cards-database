import { Card } from "../../../interfaces"
import Set from "../Stellar Crown"

const card: Card = {
	dexId: [1018],
	set: Set,

	name: {
		en: "Archaludon",
		fr: "Pondralugon",
		es: "Archaludon",
		it: "Archaludon",
		pt: "Archaludon",
		de: "Briduradon"
	},

	rarity: "Rare",
	category: "Pokemon",
	hp: 180,
	types: ["Metal"],
	evolveFrom: {
		en: "Duraludon",
		fr: "Duralugon",
		es: "Duraludon",
		it: "Duraludon",
		pt: "Duraludon",
		de: "Duraludon"
	},
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			en: "Metal Bridge",
			fr: "Pont Métal",
			es: "Puente Metálico",
			it: "Metalponte",
			pt: "Ponte Metálica",
			de: "Metallbrücke"
		},

		effect: {
			en: "All of your Pokémon that have {M} Energy attached have no Retreat Cost.",
			fr: "Vos Pokémon auxquels de l'Énergie {M} est attachée n'ont pas de Coût de Retraite.",
			es: "Ninguno de tus Pokémon que tenga alguna Energía {M} unida tiene Coste de Retirada.",
			it: "Tutti i tuoi Pokémon che hanno delle Energie {M} assegnate non hanno costo di ritirata.",
			pt: "Todos os seus Pokémon que têm Energia {M} ligada a eles não têm custo de Recuo.",
			de: "Alle deine Pokémon, an die {M}-Energie angelegt ist, haben keine Rückzugskosten."
		}
	}],

	attacks: [{
		cost: ["Metal", "Metal", "Colorless"],

		name: {
			en: "Iron Blaster",
			fr: "Explose-Fer",
			es: "Explosión Férrea",
			it: "Esplodiferro",
			pt: "Detonador de Ferro",
			de: "Eisenblaster"
		},

		effect: {
			en: "During your next turn, this Pokémon can't attack.",
			fr: "Pendant votre prochain tour, ce Pokémon ne peut pas attaquer.",
			es: "Durante tu próximo turno, este Pokémon no puede atacar.",
			it: "Durante il tuo prossimo turno, questo Pokémon non può attaccare.",
			pt: "Durante o seu próximo turno, este Pokémon não poderá atacar.",
			de: "Während deines nächsten Zuges kann dieses Pokémon nicht angreifen."
		},

		damage: 160
	}],

	weaknesses: [
		{
			type: "Fire",
			value: "×2",
		},
	],
	resistances: [
		{
			type: "Grass",
			value: "-30",
		},
	],
	retreat: 2,
	regulationMark: "H",

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 785961,
				tcgplayer: 567333
			}
		},
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 785961,
				tcgplayer: 567333
			}
		},
		{
			type: "holo",
			stamp: ["gamestop"],
			thirdParty: {
				cardmarket: 786544,
			}
		},
		{
			type: "holo",
			stamp: ["eb-games"],
			thirdParty: {
				cardmarket: 786546,
			}
		},
		{
			type: "holo",
			stamp: ["set-logo"],
			thirdParty: {
				cardmarket: 789015,
			}
		},
		{
			type: "holo",
			foil: "cosmos",
			languages: ["en"],
			thirdParty: { cardmarket: 814544, tcgplayer: 626637 }
		},
		{
			languages: ["fr", "es", "es-mx", "it", "pt", "pt-br", "pt-pt", "de", "nl", "pl", "ru"],
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				cardmarket: 814544,
			}
		},
		{
			type: "normal",
			foil: "league",
			thirdParty: {
				cardmarket: 883682,
			}
		},
		{
			type: "normal",
			stamp: ["player-rewards-program"],
			languages: ["en"],
			thirdParty: { tcgplayer: 619051 }
		},
		{
			type: "holo",
			foil: "cosmos",
			stamp: ["player-rewards-program"],
			languages: ["en"],
			thirdParty: { tcgplayer: 703830 }
		},
		{
			type: "holo",
			foil: "cosmos",
			stamp: ["gamestop"],
			languages: ["en"],
			thirdParty: { tcgplayer: 576862 }
		},
		{
			type: "holo",
			foil: "cosmos",
			stamp: ["eb-games"],
			languages: ["en"],
			thirdParty: { tcgplayer: 576864 }
		},
		{
			type: "holo",
			foil: "cosmos",
			stamp: ["set-logo"],
			languages: ["en"],
			thirdParty: { tcgplayer: 588382 }
		},
	],

	illustrator: "Oswaldo KATO",

}

export default card
